import React from "react";

function Card(props) {
    const { title, desc, link } = props;

    return (
        <div className="flex flex-col h-full">
            <div className="flex justify-between items-center mb-2">
                <div className="text-lg text-gray-02">{title}</div>
                {link && (
                    <div className="text-xs text-gray-03">{link}</div>
                )}
            </div>
            <div className="bg-white rounded-lg px-6 py-5 shadow-xl flex-1">
                {desc}
            </div>
        </div>
    );
}

export default Card;