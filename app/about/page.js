export default function About() {
  return (
    <div>
      <p className="text-yellow-300">PS C:\Sebastian&gt; cat about.txt</p>
      <h1 className="text-2xl font-bold mt-2">About Me</h1>

      <p className="mt-4">
        I am Sebastian Polegratis, 19 years old, a BSIT student at Holy Cross
        of Davao College. I want to graduate and find a job that I enjoy.
      </p>

      <hr className="my-6 border-gray-500" />

      <p className="text-yellow-300">PS C:\Sebastian&gt; ls skills</p>
      <ul className="mt-2">
        {/* CHANGE THIS: put Sebastian's real skills /}
        <li>- Java</li>
        <li>- JavaScript</li>
        <li>- HTML and CSS</li>
      </ul>

      <hr className="my-6 border-gray-500" />

      <p className="text-yellow-300">PS C:\Sebastian&gt; ls hobbies</p>
      <ul className="mt-2">
        {/ CHANGE THIS: put Sebastian's real hobbies */}
        <li>- Hobby 1</li>
        <li>- Hobby 2</li>
        <li>- Hobby 3</li>
      </ul>
    </div>
  );
}