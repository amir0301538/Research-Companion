"""Optional, worker-owned visual stream of the existing Chromium page.

No navigation, browser creation, profile access or disk recording occurs here.
CDP produces JPEG frames on page changes; delivery is throttled and nonfatal.
"""
import base64
import logging
import threading
import time
from urllib.parse import parse_qs, urlsplit

log = logging.getLogger(__name__)
DEFAULT_PREVIEW_INTERVAL = 1.0


class BrowserPreview:
    def __init__(self, page, callback, scholar_id, interval=DEFAULT_PREVIEW_INTERVAL):
        self.page = page
        self.callback = callback
        self.scholar_id = scholar_id
        self.interval = max(0.25, float(interval))
        self.owner = threading.get_ident()
        self.session = None
        self.active = False
        self.last_frame = float('-inf')
        self.failed = False

    def start(self):
        if self.callback is None:
            return
        try:
            self.session = self.page.context.new_cdp_session(self.page)
            self.active = True
            self.session.on('Page.screencastFrame', self._frame)
            self.session.send('Page.startScreencast', dict(format='jpeg', quality=85,
                              maxWidth=1920, maxHeight=1400, everyNthFrame=2))
        except Exception as error:
            self._failure(error)
            self.close()

    def _failure(self, error):
        if not self.failed:
            log.warning('Browser preview unavailable; scraping continues: %s', error)
            self.failed = True

    def _frame(self, event):
        if threading.get_ident() != self.owner:
            self._failure(RuntimeError('Preview must remain on the Playwright owner thread'))
            return
        try:
            if not self.active or self.failed:
                return
            now = time.monotonic()
            if now - self.last_frame < self.interval:
                return
            url = self.page.url
            parts = urlsplit(url)
            # Never show a previous profile, a challenge page, or an unrelated site.
            if (parts.path != '/citations' or
                    not (parts.hostname or '').startswith('scholar.google.') or
                    parse_qs(parts.query).get('user', [''])[0] != self.scholar_id):
                return
            payload = base64.b64decode(event['data'], validate=True)
            if len(payload) > 2_000_000:
                raise ValueError('Preview frame exceeds its memory limit')
            self.last_frame = now
            self.callback(dict(image=payload, url=url, google_scholar_id=self.scholar_id))
        except Exception as error:
            self._failure(error)
        finally:
            # Acknowledge dropped frames too; otherwise Chromium stops its stream.
            if self.session and self.active:
                try:
                    self.session.send('Page.screencastFrameAck', {'sessionId': event['sessionId']})
                except Exception as error:
                    self._failure(error)

    def close(self):
        self.active = False
        if self.session:
            try:
                self.session.remove_listener('Page.screencastFrame', self._frame)
                self.session.send('Page.stopScreencast')
            except Exception:
                pass
            try:
                self.session.detach()
            except Exception:
                pass
            self.session = None
