export function makeGmailComposeLink(subject: string) {
  const base =
    "https://mail.google.com/mail/u/0/#inbox?compose=CllgCJTJGLzsVCmFLBcqJNmKqZVssGgctXBsfJFmJJMpQBJxzxfTdQhLKpppQDgnSvnndjZbdQB";
  const encodedSubject = encodeURIComponent(subject);
  return `${base}&subject=${encodedSubject}`;
}
