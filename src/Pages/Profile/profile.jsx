
const Profile = () => {
    const img = "https://img.freepik.com/free-photo/abstract-grunge-decorative-relief-navy-blue-stucco-wall-texture-wide-angle-rough-colored-background_1258-28311.jpg?w=2000"
    // console.log(img)
    // const img = localImg.src

    const profileBgStyle = {
        background: `url("${img}")`,
        backgroundRepeat: "no-repeat",
        backgroundSize: "cover",
        backgroundPosition: "center",
        height: "90vh",
      };
return (
  <div className="bg-white rounded-lg shadow-lg p-8 mx-auto max-w-md">
  <div className="flex flex-col items-center mb-6">
    <img
      src="/path/to/user-avatar.png"
      alt="User Avatar"
      className="w-24 h-24 rounded-full mb-4"
    />
    <h2 className="text-2xl font-bold text-gray-800">John Doe</h2>
    <p className="text-lg text-gray-600">Frontend Developer</p>
  </div>
  <ul className="mb-6">
    <li className="flex items-center mb-2">
      <svg
        xmlns="http://www.w3.org/2000/svg"
        className="h-5 w-5 text-gray-500 mr-2"
        viewBox="0 0 20 20"
        fill="currentColor"
      >
        <path
          fillRule="evenodd"
          d="M7 4a1 1 0 011-1h4a1 1 0 011 1v1a1 1 0 01-1 1H8a1 1 0 01-1-1V4zm6 4a1 1 0 011 1v8a1 1 0 01-1 1H7a1 1 0 01-1-1V9a1 1 0 011-1h6zm-1 1H8v6h4V9z"
          clipRule="evenodd"
        />
      </svg>
      <span className="text-gray-700">Location:</span>
      <span className="ml-1 text-gray-600">New York, USA</span>
    </li>
    <li className="flex items-center mb-2">
      <svg
        xmlns="http://www.w3.org/2000/svg"
        className="h-5 w-5 text-gray-500 mr-2"
        viewBox="0 0 20 20"
        fill="currentColor"
      >
        <path
          fillRule="evenodd"
          d="M5 2a1 1 0 00-1 1v1.586L2.707 4.293A1 1 0 101.293 5.707L4 8.414V15a1 1 0 001 1h6a1 1 0 100-2H6V8.414l2.707-2.707a1 1 0 00-1.414-1.414L5 5.586V3h5a1 1 0 100-2H5z"
          clipRule="evenodd"
        />
      </svg>
      <span className="text-gray-700">Email:</span>
      <span className="ml-1 text-gray-600">johndoe@example.com</span>
    </li>
    <li className="flex items-center mb-2">
      <svg
        xmlns="http://www.w3.org/2000/svg"
        className="h-5 w-5 text-gray-500 mr-2"
        viewBox="0 0 20 20"
        fill="currentColor"
      >
        <path
          fillRule="evenodd"
          d="M14.828 6.172a5 5 0 10-7.656 6.656l.58.522a1 1 0 001.33.006l.072-.065.646-.58.012-.013a3.03 3.03 0 00.245-.278l.016-.018a1.015 1.015 0 00.066-.084 5.003 5.003 0 003.285-6.674zm-1.828 4.828a3 3 0 11-4.242-4.242 3 3 0 014.242 4.242z"
          clipRule="evenodd"
        />
      </svg>
      <span className="text-gray-700">Website:</span>
      <a
        href="https://www.example.com"
        className="ml-1 text-blue-500 hover:underline"
        target="_blank"
        rel="noopener noreferrer"
      >
        www.example.com
      </a>
    </li>
  </ul>
  <div className="flex justify-center">
    <button className="px-6 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 focus:outline-none">
      Follow
    </button>
  </div>
</div>
)
}
export default Profile;