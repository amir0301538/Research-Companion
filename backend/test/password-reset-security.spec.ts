import { ResetChallenges } from '../apps/user-service/src/password-reset';

describe('password recovery account binding', () => {
 const alice = { id:'scholar:1', email:'alice@example.test', passwordHash:'test-hash-a' };
 const bob = { id:'scholar:2', email:'bob@example.test', passwordHash:'test-hash-b' };
 it('requires the exact email, request ID and code, and rejects reuse', () => {
  const resets = new ResetChallenges('test-secret-not-production');
  const a = resets.issue(alice.email, alice)!;
  const b = resets.issue(bob.email, bob)!;
  expect(resets.consume(bob.email,a.nonce,a.code)).toBeNull();
  expect(resets.consume(alice.email,b.nonce,a.code)).toBeNull();
  expect(resets.consume(alice.email,a.nonce,a.code)).toEqual(alice);
  expect(resets.consume(alice.email,a.nonce,a.code)).toBeNull();
  expect(resets.consume(bob.email,b.nonce,b.code)).toEqual(bob);
 });
 it('cannot turn an unknown address or mismatched repository account into a valid reset', () => {
  const resets = new ResetChallenges('test-secret-not-production');
  const unknown = resets.issue('unknown@example.test')!;
  const mismatch = resets.issue('mismatch@example.test', alice)!;
  expect(resets.consume('unknown@example.test',unknown.nonce,unknown.code)).toBeNull();
  expect(resets.consume('mismatch@example.test',mismatch.nonce,mismatch.code)).toBeNull();
 });
});
