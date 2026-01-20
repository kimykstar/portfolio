import {JSX} from "react";
import { MenuList } from "./MenuList";

export const Header = () : JSX.Element => {
    return (
        <div className="flex justify-between bg-transparent fixed w-[100%] h-[4rem] p-2">
            <p></p>
            <MenuList></MenuList>
        </div>
    );
}