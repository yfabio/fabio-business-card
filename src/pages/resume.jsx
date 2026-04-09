import { FaCheck, FaLinkedin } from "react-icons/fa";

import ocjpse17 from "../assets/ocpjse17.jpg";
import lpie from "../assets/lpie.png";

const ResumePage = () => {
  return (
    <>
      <h1 className="text-3xl md:text-4xl font-semibold rounded shadow py-2 text-white text-center bg-gradient-to-r from-orange-600 to-orange-200">
        Fabio Yasuo Yamashita
      </h1>
      <div className="rounded shadow py-2 font-semibold text-md mt-4">
        <div className="flex items-center justify-around">
          <p>Sao Paulo, SP</p>
          <p>yfabioyasuo@gmail.com</p>
          <a
            className="text-4xl text-indigo-600"
            href="https://www.linkedin.com/in/fabio-yasuo-19387b153"
            target="_blank"
            rel="noopener noreferrer">
            <FaLinkedin className="fa-brands fa-linkedin" />
          </a>
        </div>
      </div>
      <div className="rounded shadow p-4 mt-4">
        <h2 className="text-2xl font-bold mt-4 text-center">
          Professional Summary
        </h2>
        <p className="text-md text-justify mt-4">
          Experienced full stack developer who has been working with Java and
          JavaScript in designing and developing userfriendly applications by
          using design patters and best practices to leveraging customer
          expectations. Excellent team player with in-depth knowledge of
          development tools.
        </p>
      </div>
      {/* Work experience  */}
      <div className="flex flex-col items-center rounded shadow p-4 mt-4">
        <h2 className="text-2xl font-bold mt-4 mb-6">Work Experience</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-2">
          {/* Tata */}
          <div className="flex flex-col items-center text-md gap-4 p-4 rounded border border-gray-400">
            <h3 className="text-lg font-bold">Developer Analyst</h3>
            <p className="capitalize font-semibold">
              tata consultancy services - <span>Sao Paulo</span>,{" "}
              <span>SP</span>
            </p>
            <p className="font-semibold">
              <span>December/2020</span> - <span>Present</span>
            </p>
            <p className="text-justify">
              I am a dedicated Full Stack Developer, consistently delivering
              innovative, scalable, and high-quality solutions that meet client
              expectations across diverse industries and challenging technical
              environments.
            </p>
            <ul className="space-y-4">
              <li className="flex">
                <FaCheck className="fa-solid fa-check text-green-500 mr-4" />
                <p className="text-justify">
                  Completed all projects on time without any bugs.
                </p>
              </li>
              <li className="flex">
                <FaCheck className="fa-solid fa-check text-green-500 mr-4" />
                <p className="text-justify">
                  Designed and implemented efficient full-stack applications.
                </p>
              </li>
              <li className="flex">
                <FaCheck className="fa-solid fa-check text-green-500 mr-4" />
                <p className="text-justify">
                  Collaborated with cross-functional teams to achieve client
                  satisfaction.
                </p>
              </li>
              <li className="flex">
                <FaCheck className="fa-solid fa-check text-green-500 mr-4" />
                <p className="text-justify">
                  Ensured code quality and best practices across development
                  cycles.
                </p>
              </li>
            </ul>
          </div>
          {/* Cognizant */}
          <div className="flex flex-col items-center text-md gap-4 p-4 rounded border border-gray-300">
            <h3 className="text-lg font-bold">Software Analyst</h3>
            <p className="capitalize font-semibold">
              cognizant - <span>Sao Paulo</span>, <span>SP</span>
            </p>
            <p className="font-semibold">
              <span>April/2020</span> - <span>December/2020</span>
            </p>
            <p className="text-justify">
              As a Developer Analyst, I focused on delivering efficient software
              solutions, improving performance, and ensuring every project
              consistently met client expectations with reliable results.
            </p>
            <ul className="space-y-4">
              <li className="flex">
                <FaCheck className="fa-solid fa-check text-green-500 mr-4" />
                <p className="text-justify">
                  Delivered all projects on time without any critical bugs.
                </p>
              </li>
              <li className="flex">
                <FaCheck className="fa-solid fa-check text-green-500 mr-4" />
                <p className="text-justify">
                  Designed scalable features that improved system performance
                  and user satisfaction.
                </p>
              </li>
              <li className="flex">
                <FaCheck className="fa-solid fa-check text-green-500 mr-4" />
                <p className="text-justify">
                  Collaborated with cross-functional teams to streamline
                  workflows.
                </p>
              </li>
              <li className="flex">
                <FaCheck className="fa-solid fa-check text-green-500 mr-4" />
                <p className="text-justify">
                  Ensured coding standards and best practices were followed
                  throughout.
                </p>
              </li>
            </ul>
          </div>
          {/* Acenture */}
          <div className="flex flex-col items-center text-md gap-4 p-4 rounded border border-gray-200">
            <h3 className="text-lg font-bold">Junior Developer</h3>
            <p className="capitalize font-semibold">
              accenture - <span>Sao Paulo</span>, <span>SP</span>
            </p>
            <p className="font-semibold">
              <span>April/2020</span> - <span>December/2020</span>
            </p>
            <p className="text-justify">
              As a junior developer, I contributed to innovative projects,
              delivering efficient solutions. My responsibilities included:
            </p>
            <ul className="space-y-4">
              <li className="flex">
                <FaCheck className="fa-solid fa-check text-green-500 mr-4" />
                <p className="text-justify">
                  Developing scalable web applications
                </p>
              </li>
              <li className="flex">
                <FaCheck className="fa-solid fa-check text-green-500 mr-4" />
                <p className="text-justify">Optimizing code performance</p>
              </li>
              <li className="flex">
                <FaCheck className="fa-solid fa-check text-green-500 mr-4" />
                <p className="text-justify">
                  Collaborating with cross-functional teams
                </p>
              </li>
            </ul>
          </div>
        </div>
      </div>
      {/* Education */}
      <div className="flex flex-col items-center text-md rounded shadow p-4 mt-4 gap-4">
        <h2 className="text-2xl font-bold mt-4">Education</h2>
        <div className="flex flex-col md:flex-row md:justify-between w-full">
          <p>Diploma</p>
          <p>Computer Nets</p>
          <p>Centro Universitario Unisantanna</p>
          <p>
            <span>Sao Paulo</span> , <span>SP</span>
          </p>
          <p>
            <span>2008</span> - <span>2013</span>
          </p>
        </div>
      </div>
      {/* Skills */}
      <div className="flex flex-col items-center text-md m:flex-row rounded shadow mt-4">
        <h2 className="text-2xl font-bold mt-4">Skills</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-2 w-full mt-4">
          <div className="flex gap-1 items-center rounded p-4">
            <FaCheck className="fa-solid fa-check text-xs" />
            <h3 className="text-lg">Java</h3>
          </div>
          <div className="flex gap-1 items-center rounded p-4">
            <FaCheck className="fa-solid fa-check text-xs" />
            <h3 className="text-lg">JavaFX</h3>
          </div>
          <div className="flex gap-1 items-center rounded p-4">
            <FaCheck className="fa-solid fa-check text-xs" />
            <h3 className="text-lg">Spring Boot</h3>
          </div>
          <div className="flex gap-1 items-center rounded p-4">
            <FaCheck className="fa-solid fa-check text-xs" />
            <h3 className="text-lg">Nodejs</h3>
          </div>
          <div className="flex gap-1 items-center rounded p-4">
            <FaCheck className="fa-solid fa-check text-xs" />
            <h3 className="text-lg">Electron</h3>
          </div>
          <div className="flex gap-1 items-center rounded p-4">
            <FaCheck className="fa-solid fa-check text-xs" />
            <h3 className="text-lg">JavaScript</h3>
          </div>
          <div className="flex gap-1 items-center rounded p-4">
            <FaCheck className="fa-solid fa-check text-xs" />
            <h3 className="text-lg uppercase">Html</h3>
          </div>
          <div className="flex gap-1 items-center rounded p-4">
            <FaCheck className="fa-solid fa-check text-xs" />
            <h3 className="text-lg uppercase">css</h3>
          </div>
          <div className="flex gap-1 items-center rounded p-4">
            <FaCheck className="fa-solid fa-check text-xs" />
            <h3 className="text-lg">React</h3>
          </div>
          <div className="flex gap-1 items-center rounded p-4">
            <FaCheck className="fa-solid fa-check text-xs" />
            <h3 className="text-lg">Angular</h3>
          </div>
          <div className="flex gap-1 items-center rounded p-4">
            <FaCheck className="fa-solid fa-check text-xs" />
            <h3 className="text-lg">Bootstrap</h3>
          </div>
          <div className="flex gap-1 items-center rounded p-4">
            <FaCheck className="fa-solid fa-check text-xs" />
            <h3 className="text-lg">Tailwindcss</h3>
          </div>
          <div className="flex gap-1 items-center rounded p-4">
            <FaCheck className="fa-solid fa-check text-xs" />
            <h3 className="text-lg">Databases</h3>
          </div>
        </div>
      </div>
      {/* Cetifications */}
      <div className="flex flex-col items-center rounded shadow p-4 mt-4">
        <h2 className="text-2xl font-bold mt-4">Certifications</h2>
        <div className="flex items-center justify-center gap-10 text-md mt-4">
          <div className="flex flex-col md:flex-row items-center rounded-sm">
            <div className="w-60 h-48 overflow-hidden rounded-md">
              <img
                className="w-full h-full object-contain"
                src={ocjpse17}
                alt="JavaSE17"
              />
            </div>
            <div>
              <h3 className="font-semibold">Oracle Certified Professional</h3>
              <p>Java SE 17 Developer</p>
              <p>Oracle</p>
              <p>2024</p>
            </div>
          </div>

          <div className="flex flex-col md:flex-row items-center rounded-sm">
            <div className="w-42 h-28 overflow-hidden rounded-md">
              <img
                className="w-full h-full object-contain"
                src={lpie}
                alt="LPI Essentials"
              />
            </div>
            <div>
              <h3 className="font-semibold">Linux Professional Institute</h3>
              <p>LPI Essentials</p>
              <p>LPI</p>
              <p>2026</p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default ResumePage;
