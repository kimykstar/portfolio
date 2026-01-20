import Image from "next/image";
import myImage from "../../김영관.jpg";
import {JSX} from "react";

export const About = () : JSX.Element => {
    return (
        <div className="flex ml-30 mt-17">
            <Image src={myImage} alt="profile" className="w-[10rem] rounded-sm shadow-sm"></Image>
            <div className="flex-col ml-5 mr-5 rounded-sm shadow-md p-3 right-slide bg-opacity-95">
                <h1 className="text-3xl ml-20 text-center">안녕하세요. <br/> "도전을 통한 성장을 추구하는 개발자" 김영관입니다.</h1>
                <div className="mt-5 ml-2">
                    <p>
                        <a className="text-blue-400" href="https://github.com/kimykstar/LearnDockerJava/tree/main">서비스
                            개선</a>과,
                        <a className="text-blue-400" href="https://github.com/kimykstar/WAS-Web-Application-Server-">WAS서버
                            프레임 워크 개발에</a> 도전하며 기술의
                        동작 원리를 분석하며 문제를 분석하고 해결해온 경험을 통해 ‘본질 파악’의 중요성을 몸소 느낄 수 있었습니다.</p>
                    <p>앞으로의 개발 과정에서 마주한 문제의 '본질'을 파악하고 해결하기를 도전하며 성장하는 개발자가 되고자 합니다.</p>
                </div>
            </div>
        </div>
    );
}