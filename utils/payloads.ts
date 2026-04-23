export const payloads = {
  script: [
    '<script>alert(1)</script>',
    '<img src=x onerror=alert(1)>'
  ],
  html: ['<b>test</b>', '<div>hack</div>'],
  special: [`' OR 1=1 --`, `<>&"`],
  long: 'A'.repeat(3000),
  malformed: ['<script', '{{{', '<<>>']
};