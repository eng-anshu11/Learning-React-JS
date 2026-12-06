
import React, {useEffect} from "react";

const Navbar = ({color}) => {
   useEffect(() => {
    alert('color was changed')
   }, []);
  return (
    <div>
      I am navbar {color} heheheh...      {/*yaha pe navy blue heheheh ho jayega*/}
    </div>
  )
}

export default Navbar
