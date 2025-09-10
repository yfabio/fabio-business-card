const ContactPage = () => {
  return (
    <>
      <h1 class="text-4xl capitalize font-bold text-center mb-2">
        Keep in Touch
      </h1>
      <div class="max-w-4xl mx-auto shadow rounded p-6">
        <form>
          <div class="flex flex-col gap-2 mt-4">
            <label
              class="block text-xl font-semibold"
              for="name">
              Name
            </label>
            <input
              type="text"
              name="name"
              placeholder="Full Name"
              id="name"
              class="py-2 rounded w-full border text-lg"
              required
            />
          </div>
          <div class="flex flex-col gap-2 mt-4">
            <label
              class="block text-xl font-semibold"
              for="email">
              Email
            </label>
            <input
              type="email"
              name="email"
              placeholder="Email"
              id="email"
              class="py-2 rounded w-full border text-lg"
              required
            />
          </div>
          <div class="flex flex-col gap-2 mt-4">
            <label
              class="block text-xl font-semibold"
              for="subject">
              Subject
            </label>
            <input
              type="text"
              name="subject"
              placeholder="Subject"
              id="subject"
              class="py-2 rounded w-full border text-lg"
              required
            />
          </div>
          <div class="flex flex-col gap-2 mt-4">
            <label
              class="block text-xl font-semibold"
              for="message">
              Message
            </label>
            <textarea
              type="text"
              name="message"
              placeholder="Message"
              id="message"
              rows="4"
              class="py-2 rounded w-full border text-lg"
              required></textarea>
          </div>
          <div class="flex justify-end">
            <button
              class="bg-indigo-600 text-white py-2 px-4 rounded-sm shadow cursor-pointer font-semibold text-lg transition duration-300 hover:bg-indigo-900 mt-4"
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
