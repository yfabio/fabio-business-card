import {
  FaServer,
  FaCode,
  FaDesktop,
  FaPalette,
  FaDatabase,
  FaNetworkWired,
} from "react-icons/fa";

const AboutPage = () => {
  return (
    <>
      <h1 className="text-2xl text-center md:text-4xl md:text-start font-bold">
        About <strong>Me</strong>
      </h1>
      <div className="flex flex-col md:flex-row mt-4 gap-4">
        <p className="text-lg md:text-xl text-justify flex-1">
          Experienced developer with years of expertise in Java and JavaScript,
          focused on delivering clean, scalable, and efficient code. Skilled in
          problem-solving and application development, I create innovative
          solutions that improve performance, enhance usability, and support
          business growth effectively.
        </p>
        <div className="flex-1">
          <ul className="flex flex-col justify-center gap-4 h-full text-xl px-10">
            <li className="flex justify-between">
              <span>Residence</span>
              <span>Brazil</span>
            </li>
            <li className="flex justify-between">
              <span>City</span>
              <span>Sao Paulo, SP</span>
            </li>
            <li className="flex justify-between">
              <span>Email</span>
              <span>yfabioyasuo@gmail</span>
            </li>
          </ul>
        </div>
      </div>
      <div className="mt-6">
        <h3 className="text-4xl">
          What I <strong>do</strong>
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">
          <div className="flex flex-col p-2 gap-2 rounded shadow">
            <FaServer className="fa-solid fa-server text-5xl text-indigo-600" />
            <h4 className="text-2xl">Backend</h4>
            <p className="font-medium text-lg">
              I develop backend systems using Java and Node.js. By applying REST
              principles, authentication, and error handling, I ensure scalable,
              secure, and reliable server-side logic that efficiently supports
              applications and data processing.
            </p>
          </div>
          <div className="flex flex-col p-2 gap-2 rounded shadow">
            <FaCode className="fa-solid fa-code text-5xl text-indigo-600" />
            <h4 className="text-2xl">Frontend</h4>
            <p className="font-medium text-lg">
              I create interactive user interfaces with React and JavaScript. My
              work focuses on building responsive designs, optimizing
              performance, and ensuring accessibility so users enjoy fast,
              consistent, and engaging digital experiences across devices.
            </p>
          </div>
          <div className="flex flex-col p-2 gap-2 rounded shadow">
            <FaDesktop className="fa-solid fa-desktop text-5xl text-indigo-600" />
            <h4 className="text-2xl">Desktop Development</h4>
            <p className="font-medium text-lg">
              I build cross-platform desktop applications using JavaFX and
              Electron. These frameworks allow me to deliver native-like
              performance, seamless integration with system features, and clean
              user interfaces that improve usability and productivity.
            </p>
          </div>
          <div className="flex flex-col p-2 gap-2 rounded shadow">
            <FaPalette className="fa-solid fa-palette text-5xl text-indigo-600" />
            <h4 className="text-2xl">Design</h4>
            <p className="font-medium text-lg">
              I design interfaces that balance usability and aesthetics. By
              applying modern UI/UX principles, color theory, and typography, I
              create layouts that enhance clarity, improve navigation, and
              provide a professional visual experience.
            </p>
          </div>
          <div className="flex flex-col p-2 gap-2 rounded shadow">
            <FaDatabase className="fa-solid fa-database text-5xl text-indigo-600" />
            <h4 className="text-2xl">Database</h4>
            <p className="font-medium text-lg">
              I work with SQL and NoSQL databases, focusing on schema design,
              indexing, and query optimization. My goal is to ensure data
              integrity, security, and high performance for applications
              requiring reliable information management.
            </p>
          </div>
          <div className="flex flex-col p-2 gap-2 rounded shadow">
            <FaNetworkWired className="fa-solid fa-network-wired text-5xl text-indigo-600" />
            <h4 className="text-2xl">API</h4>
            <p className="font-medium text-lg">
              I design and implement RESTful APIs with JSON support. By ensuring
              proper documentation, versioning, and authentication, I make
              systems more maintainable, scalable, and able to communicate
              seamlessly with other services and platforms.
            </p>
          </div>
        </div>
      </div>
    </>
  );
};

export default AboutPage;
