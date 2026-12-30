
const Contact = () => {
  return (
    <section className="container-page animate-page-in pt-8 sm:pt-12">
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-2 lg:gap-16">

        <div>
          <h1 className="page-title">Get in touch</h1>
          <p className="mt-2 text-sm text-stone-600">
            Have a question or feedback? Send us a message and we&apos;ll get back to you.
          </p>
          <form className="mt-8 space-y-5" onSubmit={(e) => e.preventDefault()}>
            <div>
              <label className="label-field" htmlFor="name">
                Your name
              </label>
              <input id="name" type="text" className="input-field" placeholder="Enter your name" />
            </div>
            <div>
              <label className="label-field" htmlFor="email">
                Your email
              </label>
              <input id="email" type="email" className="input-field" placeholder="Enter your email" />
            </div>
            <div>
              <label className="label-field" htmlFor="message">
                Your message
              </label>
              <textarea
                id="message"
                className="textarea-field"
                rows="4"
                placeholder="Write your message"
              ></textarea>
            </div>
            <button type="submit" className="btn-primary">
              Send message
            </button>
          </form>
        </div>


        <div>
          <h2 className="section-title">Contact info</h2>
          <p className="mt-2 text-sm leading-relaxed text-stone-600">
            Feel free to reach out to us at any time. We&apos;re here to help.
          </p>

          <dl className="mt-6 space-y-4 text-sm">
            <div className="flex gap-2">
              <dt className="w-20 shrink-0 font-medium text-stone-900">Address</dt>
              <dd className="text-stone-600">123 Main Street, Cityville, USA</dd>
            </div>
            <div className="flex gap-2">
              <dt className="w-20 shrink-0 font-medium text-stone-900">Phone</dt>
              <dd className="text-stone-600">+1 (123) 456-7890</dd>
            </div>
            <div className="flex gap-2">
              <dt className="w-20 shrink-0 font-medium text-stone-900">Email</dt>
              <dd className="text-stone-600">support@bazaarbuddy.com</dd>
            </div>
          </dl>

          <div className="mt-8 overflow-hidden rounded-xl border border-stone-200">
            <iframe
              title="Google Map"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3153.834434509163!2d-122.42067968425112!3d37.77492977975992!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x80858156c36e1287%3A0xb50d9f4dc84b33!2s123%20Main%20Street%2C%20San%20Francisco%2C%20CA%2094105%2C%20USA!5e0!3m2!1sen!2sbd!4v1690231245781!5m2!1sen!2sbd"
              className="h-60 w-full border-0"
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
