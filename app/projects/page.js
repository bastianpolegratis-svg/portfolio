export default function Projects() {
  return (
    <div>
      <p className="text-yellow-300">PS C:\Sebastian&gt; ls projects</p>
      <h1 className="text-2xl font-bold mt-2">My Projects</h1>

      <hr className="my-6 border-gray-500" />

      {/* CHANGE THIS: put Sebastian's real projects */}
      <h2 className="text-xl text-green-400">Project One</h2>
      <p className="mt-2">
        Short description of what this project does and what you used to build it.
      </p>

      <hr className="my-6 border-gray-500" />

      <h2 className="text-xl text-green-400">Project Two</h2>
      <p className="mt-2">
        Short description of what this project does and what you used to build it.
      </p>

      <hr className="my-6 border-gray-500" />

      <h2 className="text-xl text-green-400">Portfolio Website</h2>
      <p className="mt-2">
        This website! Built with Next.js and Tailwind CSS.
      </p>
    </div>
  );
}
