export default function RecaptchaNotice() {
  return (
    <p style={{ fontSize: '11px', lineHeight: 1.45, opacity: 0.72, marginTop: '10px' }}>
      This site is protected by reCAPTCHA and the Google{' '}
      <a href="https://policies.google.com/privacy" target="_blank" rel="noreferrer">Privacy Policy</a>
      {' '}and{' '}
      <a href="https://policies.google.com/terms" target="_blank" rel="noreferrer">Terms of Service</a> apply.
    </p>
  )
}
