import { NavbarIMG } from "../../../Image-data/Navbar";

const Navbar = () => {
  const header_shape = NavbarIMG.header_shape;
  return (
    <div>
      This is a Navbar Section
      <img src={header_shape} alt="" />
    </div>
  );
};

export default Navbar;
