import { FiMail, FiMapPin, FiPhone } from 'react-icons/fi';

const contactDetails = [
  { icon: FiMapPin, label: 'Address', value: '123 Main Street, Cityville, USA' },
  { icon: FiPhone, label: 'Phone', value: '+1 (123) 456-7890' },
  { icon: FiMail, label: 'Email', value: 'support@bazaarbuddy.com' },
];

const Contact = () => {
  return (
    <section className="container-page animate-page-in pt-8 sm:pt-12">
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-2 lg:gap-16">
        <div>
          <h1 className="page-title">Get in touch</h1>
          <p className="mt-2 max-w-lg text-sm leading-relaxed text-stone-600">
            Have a question or feedback? Reach out to us using any of the details on this page
            and we&apos;ll get back to you.
          </p>

          <dl className="mt-8 space-y-5 text-sm">
            {contactDetails.map(({ icon: Icon, label, value }) => (
              <div key={label} className="flex items-start gap-3">
                <span className="mt-0.5 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-stone-100 text-stone-600">
                  <Icon className="h-4 w-4" aria-hidden="true" />
                </span>
                <div>
                  <dt className="text-xs font-semibold uppercase tracking-wider text-stone-500">{label}</dt>
                  <dd className="mt-0.5 text-stone-800">{value}</dd>
                </div>
              </div>
            ))}
          </dl>

          <a href="mailto:support@bazaarbuddy.com" className="btn-primary mt-8 px-6">
            Email support
          </a>
        </div>

        <div>
          <div className="overflow-hidden rounded-xl border border-stone-200">
            <iframe
              title="Google Map"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3153.834434509163!2d-122.42067968425112!3d37.77492977975992!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x80858156c36e1287%3A0xb50d9f4dc84b33!2s123%20Main%20Street%2C%20San%20Francisco%2C%20CA%2094105%2C%20USA!5e0!3m2!1sen!2sbd!4v1690231245781!5m2!1sen!2sbd"
              className="h-72 w-full border-0 lg:h-full lg:min-h-[24rem]"
              allowFullScreen
              loading="lazy"
            ></iframe>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
