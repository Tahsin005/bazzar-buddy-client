import { FiArrowRight, FiClock, FiMail, FiMapPin, FiPhone } from 'react-icons/fi';

const contactDetails = [
  { icon: FiMapPin, label: 'Address', value: '123 Main Street, Cityville, USA' },
  { icon: FiPhone, label: 'Phone', value: '+1 (123) 456-7890' },
  { icon: FiMail, label: 'Email', value: 'support@bazaarbuddy.com' },
  { icon: FiClock, label: 'Response time', value: 'Usually within one business day' },
];

const Contact = () => {
  return (
    <section className="container-page animate-page-in pt-8 sm:pt-12">
      <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1fr_1.15fr] lg:gap-16">
        <div>
          <p className="eyebrow">Contact</p>
          <h1 className="page-title mt-3">Get in touch</h1>
          <p className="mt-4 max-w-md text-[15px] leading-relaxed text-stone-600">
            Have a question, a listing to report, or just feedback? Reach out using any of the
            details here and we&apos;ll get back to you.
          </p>

          <dl className="mt-9 space-y-6">
            {contactDetails.map(({ icon: Icon, label, value }) => (
              <div key={label} className="flex items-start gap-3.5">
                <span className="mt-0.5 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-stone-100 text-stone-700">
                  <Icon className="h-4 w-4" aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <dt className="text-[11px] font-bold uppercase tracking-[0.14em] text-stone-500">
                    {label}
                  </dt>
                  <dd className="mt-0.5 text-[15px] font-medium text-stone-900">{value}</dd>
                </div>
              </div>
            ))}
          </dl>

          <a href="mailto:support@bazaarbuddy.com" className="btn-primary mt-9 px-6">
            Email support
            <FiArrowRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>

        <div className="overflow-hidden rounded-[2rem] border border-stone-200/80 shadow-card">
          <iframe
            title="Google Map"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3153.834434509163!2d-122.42067968425112!3d37.77492977975992!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x80858156c36e1287%3A0xb50d9f4dc84b33!2s123%20Main%20Street%2C%20San%20Francisco%2C%20CA%2094105%2C%20USA!5e0!3m2!1sen!2sbd!4v1690231245781!5m2!1sen!2sbd"
            className="h-80 w-full border-0 sm:h-full lg:min-h-[30rem]"
            allowFullScreen
            loading="lazy"
          ></iframe>
        </div>
      </div>
    </section>
  );
};

export default Contact;
