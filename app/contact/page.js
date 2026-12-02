export default function Contact() {
  return (
    <div>
      <p className="text-yellow-300">PS C:\Sebastian&gt; cat contact.txt</p>
      <h1 className="text-2xl font-bold mt-2">Contact Me</h1>

      <hr className="my-6 border-gray-500" />

      <p>
        Email:{" "}
        {/* CHANGE THIS: put Sebastian's real email in both places /}
        <a
          href="mailto:SEBASTIAN-EMAIL-HERE"
          className="text-green-400 hover:underline"
        >
          SEBASTIAN-EMAIL-HERE
        </a>
      </p>
      <p className="mt-2">
        GitHub:{" "}
        {/ CHANGE THIS: put Sebastian's real GitHub link in both places */}
        <a
          href="https://github.com/SEBASTIAN-USERNAME-HERE"
          target="_blank"
          className="text-green-400 hover:underline"
        >
          github.com/SEBASTIAN-USERNAME-HERE
        </a>
      </p>
    </div>
  );
}