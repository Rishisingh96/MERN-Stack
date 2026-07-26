import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";


export default function RootLayout({ children, team,rishi }) {
  return (
    <html
      lang="en"
    >

      <body className="w-screen h-screen flex">
        {/* When we write hello world or nay think in layout rootlayout than he show every url page  */}
        {/* <div>Hello Rishi </div> */}

        {/* Team , page screen , we can device page using team @ */}
        <div className="w-[50%] bg-amber-100">{children}</div>
        <div className="w-[50%] bg-amber-500">{team}</div>
        <div className="w-[50%] ">{rishi}</div>
       
        </body>
    </html>
  );
}
