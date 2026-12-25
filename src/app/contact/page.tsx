
function submitMessage(
  event: FormEvent<HTMLFormElement>
) {
  event.preventDefault();

  if (
    !form.name.trim() ||
    !form.email.trim() ||
    !form.category ||
    !form.subject.trim() ||
    form.message.trim().length < 10
  ) {
    setStatus('error');
    setFeedback(
      'Please complete all required fields.'
    );
    return;
  }

  const subject = encodeURIComponent(
    `[Portfolio] ${form.subject}`
  );

  const body = encodeURIComponent(
    [
      'Hi Uravi,',
      '',
      form.message,
      '',
      'Best,',
      form.name,
      '',
      `Email: ${form.email}`,
      `Reason: ${form.category}`,
    ].join('\r\n')
  );

  window.location.href =
    `mailto:uravi528@gmail.com?subject=${subject}&body=${body}`;

  setStatus('idle');

  setFeedback(
    'Your email draft is ready. Please send it through your email application.'
  );
}
