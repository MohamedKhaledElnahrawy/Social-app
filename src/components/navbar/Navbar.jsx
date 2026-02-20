import React, { useContext,  } from "react";
import {
  Navbar as NavbarHero,
  NavbarBrand,
  NavbarContent,
  NavbarItem,
  Link, Button
} from "@heroui/react";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";


export default function Navbar() {
  const {isLogedIn , setIsLogedIn} = useContext(AuthContext);
  const Navigate = useNavigate()

  function logOut(){
    localStorage.removeItem("token");
    setIsLogedIn (false);

  }

  return (
    <div>
      <NavbarHero className="bg-blue-100">
        <NavbarBrand>
          <Link to={"/"} className="font-bold text-inherit">
            ACME
          </Link>
        </NavbarBrand>
        <NavbarContent className="hidden sm:flex gap-4" justify="center">
          {isLogedIn ? (
            <>
              <NavbarItem onClick={()=>logOut()}>
                <span color="foreground" className="cursor-pointer">
                  LogOut
                </span>
              </NavbarItem>
              <NavbarItem>
                <Link color="foreground" to="/profile">
                  Profile
                </Link>
              </NavbarItem>
            </>
          ) : (
            <>
              <NavbarItem>
                <Link color="foreground" to="/login">
                  LogIn
                </Link>
              </NavbarItem>
              <NavbarItem>
                <Link color="foreground" to="/login">
                  LogOut
                </Link>
              </NavbarItem>
            </>
          )}
        </NavbarContent>
      </NavbarHero>
    </div>
  );
}
