const Footer = () => {
  return (
    <footer className="w-full bg-white border-t pt-10 px-5 md:px-20 text-sm text-black font-Poppine">
      <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-4 gap-8 mb-10">
        {/* ZANDO APP */}
        <div>
          <h3 className="font-bold mb-3">ZANDO APP</h3>
          <img
            src="https://api.qrserver.com/v1/create-qr-code/?data=zando&size=100x100"
            alt="QR"
            className="w-[100px] h-[100px]"
          />
        </div>

        {/* LOYALTY */}
        <div>
          <h3 className="font-bold mb-3">LOYALTY</h3>
          <p>Membership & Benefits</p>
        </div>

        {/* FOLLOW US */}
        <div>
          <h3 className="font-bold mb-3">FOLLOW US</h3>
          <ul className="space-y-2">
            <li>Facebook</li>
            <li>Instagram</li>
            <li>TikTok</li>
            <li>Youtube</li>
          </ul>
        </div>

        {/* CUSTOMER SERVICE */}
        <div>
          <h3 className="font-bold mb-3">CUSTOMER SERVICES</h3>
          <ul className="space-y-2">
            <li>Online exchange policy</li>
            <li>Privacy Policy</li>
            <li>FAQs & guides</li>
            <li>Find a store</li>
          </ul>
        </div>

        {/* CONTACT US */}
        <div>
          <h3 className="font-bold mb-3">CONTACT US</h3>
          <ul className="space-y-2">
            <li>info@zandokh.com</li>
            <li>(+855) 081 999 716</li>
            <li>(+855) 061 330 330</li>
            <li>Telegram</li>
          </ul>
        </div>

        {/* WE ACCEPT */}
        <div>
          <h3 className="font-bold mb-3">WE ACCEPT</h3>
          <div className="flex flex-wrap gap-2 items-center">
            <img
              src="https://zandokh.com/image/catalog/logo/web-footer/We-accept-payment%E2%80%93for-web-footer-1.png"
              className="w-[300px]"
              alt="ABA"
            />
          </div>
        </div>
      </div>

      <hr className="my-5 border-gray-300" />

      <p className="text-center text-sm text-gray-500 pb-5">
        © 2015 - 2025 Zando. All rights reserved.
      </p>
    </footer>
  );
};

export default Footer;
