import serviceimg1 from '../../assets/serviceimg1.png';
import serviceimg2 from '../../assets/serviceimg2.png';
import serviceimg3 from '../../assets/serviceimg3.png';


function FooterSupport() {
  const supportItems = [
    {
      title: "PMDC Verified Doctors",
      subtitle: "Authentic & updated information",
      icon: serviceimg1,
    },
    {
      title: "Reliable Customer Support",
      subtitle: "7 days a week",
      icon: serviceimg2,
    },
    {
      title: "Secure Online Payment",
      subtitle: "Secure checkout using SSL Certificate",
      icon: serviceimg3,
    },
  ];

  return (
    <div className="flex space-x-6 mt-8">
      {supportItems.map((item, index) => (
        <div
          key={index}
          className="flex items-center px-4 py-3 rounded-md w-max"
        >
          <img
            src={item.icon}
            alt={item.title}
            className="w-18 h-22 object-contain"
          />
          <div >
            <p className="font-semibold text-white text-left text-[18px] ">{item.title}</p>
            <p className="text-sm text-white text-[14px] w-54">{item.subtitle}</p>
          </div>
        </div>
      ))}
    </div>
  );
}

export default FooterSupport;
