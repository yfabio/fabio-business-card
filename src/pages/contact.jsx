const ContactPage = () => {
  return (
    <>
      <h1 className="text-4xl capitalize font-bold text-center mb-2">
        Keep in Touch
      </h1>
      <div className="max-w-2xl text-md mx-auto shadow rounded p-4">
        <form
          action="https://formspree.io/f/xjkezzwl"
          method="POST">
          <div className="flex flex-col gap-2 mt-4">
            <label
              className="block font-semibold"
              htmlFor="name">
              Name
            </label>
            <input
              type="text"
              name="name"
              placeholder="Full Name"
              id="name"
              className="py-2 rounded w-full border text-lg"
              required
            />
          </div>
          <div className="flex flex-col gap-2 mt-4">
            <label
              className="block  font-semibold"
              htmlFor="email">
              Email
            </label>
            <input
              type="email"
              name="email"
              placeholder="Email"
              id="email"
              className="py-2 rounded w-full border text-lg"
              required
            />
          </div>
          <div className="flex flex-col gap-2 mt-4">
            <label
              className="block  font-semibold"
              htmlFor="subject">
              Subject
            </label>
            <input
              type="text"
              name="subject"
              placeholder="Subject"
              id="subject"
              className="py-2 rounded w-full border text-lg"
              required
            />
          </div>
          <div className="flex flex-col gap-2 mt-4">
            <label
              className="block  font-semibold"
              htmlFor="message">
              Message
            </label>
            <textarea
              type="text"
              name="message"
              placeholder="Message"
              id="message"
              rows="4"
              className="py-2 rounded w-full border text-lg"
              required></textarea>
          </div>
          <div className="flex justify-end">
            <button
              className="bg-indigo-600 text-white py-1 px-4 rounded-sm shadow cursor-pointer font-semibold text-lg transition duration-300 hover:bg-indigo-900 mt-4"
              type="submit">
              Send Message
            </button>
          </div>
        </form>
      </div>
    </>
  );
};

export default ContactPage;
