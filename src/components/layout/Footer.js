export default function Footer() {
  return (
    <footer id="footer" className="bg-[#F0F0F5] mt-20">

      <div className="container mx-auto px-8 py-14">

        {/* Top */}
        <div className="flex justify-between flex-wrap gap-10 border-b pb-10">

          <div>
            <h1 className="text-3xl font-bold text-[#FF5200]">
              Swiggy
            </h1>
            <p className="text-gray-500 mt-2">
              © 2026 Swiggy Limited
            </p>
          </div>

          <div>
            <h2 className="font-bold text-lg mb-3">
              Company
            </h2>

            <ul className="space-y-2 text-gray-600">
              <li><a href="#">About</a></li>
              <li><a href="#">Careers</a></li>
              <li><a href="#">Team</a></li>
              <li><a href="#">Swiggy One</a></li>
              <li><a href="#">Swiggy Instamart</a></li>
            </ul>
          </div>

          <div>
            <h2 className="font-bold text-lg mb-3">
              Contact
            </h2>

            <ul className="space-y-2 text-gray-600">
              <li><a href="#">Help & Support</a></li>
              <li><a href="#">Partner With Us</a></li>
              <li><a href="#">Ride With Us</a></li>
            </ul>
          </div>

          <div>
            <h2 className="font-bold text-lg mb-3">
              Legal
            </h2>

            <ul className="space-y-2 text-gray-600">
              <li><a href="#">Terms & Conditions</a></li>
              <li><a href="#">Cookie Policy</a></li>
              <li><a href="#">Privacy Policy</a></li>
            </ul>
          </div>

          <div>
            <h2 className="font-bold text-lg mb-3">
              Available In
            </h2>

            <ul className="space-y-2 text-gray-600">
              <li>Delhi</li>
              <li>Mumbai</li>
              <li>Bangalore</li>
              <li>Hyderabad</li>
              <li>Pune</li>
            </ul>
          </div>

        </div>

        {/* Bottom */}
        <div className="flex justify-between items-center flex-wrap gap-6 pt-8">

          <h2 className="text-2xl font-bold">
            For better experience, download the Swiggy app now
          </h2>

          <div className="flex gap-4">

            <a target="_blank" href="https://itunes.apple.com/in/app/id989540920?referrer=utm_source%3Dswiggy%26utm_medium%3Dhomepage">
              <img
                className="h-14"
                src="https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_200,h_65/icon-AppStore_lg30tv"
                alt="App Store"
              />
            </a>

            <a target="_blank" href="https://play.google.com/store/apps/details?id=in.swiggy.android&referrer=utm_source%3Dswiggy%26utm_medium%3Dheader">
              <img
                className="h-14"
                src="https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_200,h_65/icon-GooglePlay_1_zixjxl"
                alt="Play Store"
              />
            </a>

          </div>

        </div>

      </div>

    </footer>
  );
}