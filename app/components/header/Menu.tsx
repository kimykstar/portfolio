import {JSX} from "react";

export const Menu = (props: { name: string }) : JSX.Element => {
    return (
        <div className="mr-3 text-xl p-3 rounded-xl hover:bg-gray-100 cursor-default">
            {props.name}
        </div>
    );
}