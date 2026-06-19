const reportWebVitals = onPerfEntry => {
  if (onPerfEntry && onPerfEntry instanceof Function) {
    import('web-vitals').then(({ getCLS, getFID, getFCP, getLCP, getTTFB }) => {
      getCLS(onPerfEntry);
      getFID(onPerfEntry);
      getFCP(onPerfEntry);
      getLCP(onPerfEntry);
      getTTFB(onPerfEntry);
    });
  }
};

export default reportWebVitals;


//app.js
import Navbar from "./components/Navbar";
import Signup from "./components/Signup";
import StudentList from "./components/StudentList";

export default function App(){
  return (
    <div className="bg-dark min-vh-100">
      <Navbar />

      <div className="container mt-4">
        <Signup />
        <StudentList />
      </div>
    </div>
  );
}