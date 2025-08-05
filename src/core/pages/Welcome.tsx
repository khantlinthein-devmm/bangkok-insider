import { Link } from "@tanstack/react-router";

function Welcome() {
  return (
    <>
      <section className="mt-10 ml-10">
        <header>
          <h1>Welcome From Bangkok Insider Property Hub</h1>
        </header>

        <article className="text-lg">
          <p>One Place All Solutions</p>
        </article>
      </section>

      <section className="grid grid-cols-2">
        <section className="bg-gray-100 text-orange-600 w-[50pc] h-[30pc] rounded-2xl ml-15 mt-20 ">
          <article className="pt-10 pl-15">
            <h4 className="text-2xl">Who is Bangkok Insider?</h4>
            <p className="text-xl pr-15 pt-5">
              Bangkok Insider is your go-to resource for visa application
              assistance, travel tips, and expat living in Thailand. We offer
              expert guides on Thai visas, local insights, and up-to-date
              information to help tourists, digital nomads, and expats navigate
              life in Bangkok with confidence. Discover everything you need to
              know about moving to, living in, or visiting Bangkok — all in one
              place.
            </p>

            <p className="text-xl pr-15 pt-5">
              From detailed visa requirements and step-by-step application
              guides to tips on affordable housing, transportation, and the best
              local experiences, Bangkok Insider helps you make informed
              decisions. Our content is regularly updated by locals and expats,
              ensuring you get accurate and practical advice tailored to real
              life in Bangkok.
            </p>
          </article>
        </section>

        <section className="bg-gray-100 text-gray-600 w-[150px] h-[120px] ml-25 mt-20 rounded-2xl items-center justify-center-safe flex hover:bg-amber-500 hover:text-white pointer ">
          <article>
            <p className='ml-9'>CTA</p>
            <p>(Call To Action)</p>
          </article>
        </section>
      </section>

      <section className="pt-10 ml-[57pc]">
        <button className="w-[250px] text-blue-600 ">
          <Link to="/home">Click to Home Page</Link>
        </button>
      </section>
    </>
  );
}

export default Welcome;
