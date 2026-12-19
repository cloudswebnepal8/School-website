import Footer from "./Footer";

import useContactForm from "./useContactForm";

function Contact() {
  const { submitted, handleSubmit } = useContactForm();

  return (
    <section>
      <form onSubmit={handleSubmit}>
        <div className="min-h-screen bg-white-100 p-10">
          <h1 className="text-3xl font-bold text-center mb-8">Enroll</h1>

          <div className="max-w-[800px] mx-auto bg-white p-8 rounded-xl shadow-md">
            <input
              type="text"
              placeholder="Parent Name "
              className="w-full border p-3 rounded-lg mb-4"
            />
            <input
              type="text"
              placeholder="Child Name "
              className="w-full border p-3 rounded-lg mb-4"
            />
            <input
              type="email"
              placeholder="Enter your email"
              className="w-full border p-3 rounded-lg mb-4"
            />
            <input
              type="tel"
              placeholder="Enter your phone number"
              maxLength={10}
              pattern="[0-9]{10}"
              required
              className="w-full border p-3 rounded-lg mb-4"
            />
            <select
              name="program"
              defaultValue=""
              required
              className="w-full border p-3 rounded-lg mb-4"
            >
              <option value="" disabled className="text-gray">
                Choose a program
              </option>

              <option value="Nursery">Nursery</option>
              <option value="Kindergarten">Kindergarten</option>
              <option value="Primary School">Primary School</option>
            </select>
            <input
              type="text"
              placeholder="Message (optional) "
              className="w-full border p-3 rounded-lg mb-4"
            />
            <button
              type="submit"
              className="w-full border p-3 rounded-lg mb-4 bg-pink-500 text-white "
            >
              submit
            </button>
            {submitted && (
              <p className="text-green-600 mt-4 text-center">
                Your message has been submitted successfully!
              </p>
            )}
          </div>
        </div>
      </form>
      <Footer />
    </section>
  );
}

export default Contact;
{
  /*- submitted stores whether the form has been submitted.
- setSubmitted() changes that value.
- false means the form has not been submitted yet. */
}
