const faqs = [
  ['How fresh are the snacks?', 'Every batch is made in small quantities and packed for dispatch quickly.'],
  ['Do you deliver across India?', 'Yes, Snacks Yoo ships pan-India with tracked delivery partners.'],
  ['Can I order on WhatsApp?', 'Yes, use the WhatsApp order button to start a direct order chat.'],
];

export default function FAQ() {
  return (
    <section className="section faq-section" id="faq">
      <div className="container faq-wrap">
        <div className="section-heading">
          <h2>FAQ</h2>
          <p>Quick answers before you order.</p>
        </div>
        <div className="faq-list">
          {faqs.map(([question, answer]) => (
            <details key={question}>
              <summary>{question}</summary>
              <p>{answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
