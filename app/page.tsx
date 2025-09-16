
export default function Home() {
  return (
      <section className="bg-pink-500 min-h-screen flex flex-col items-center">

          <h1 className="text-3xl font-bold text-white text-center pt-4">Hello World</h1>
           className="flex flex-wrap items-center justify-center w-full">
              <button className="mt-4 rounded bg-black px-4 py-2 text-white cursor-pointer hover:bg-gray-700">Click Me</button>
                <Greeting name="KTP" />


      </section>

  );
}
