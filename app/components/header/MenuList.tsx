import {JSX} from "react";
import { Menu } from "./Menu";

export const MenuList = () : JSX.Element => {
    const menuList : string[] = ["Intro", "About", "Skills", "Projects"];

    return (
        <div className="flex flex-row">
            {menuList.map(element =>
                <Menu key={element} name={element}></Menu>
            )}
        </div>
    )
}