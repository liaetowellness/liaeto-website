import type {Metadata} from 'next';
import './globals.css';
import './wellness.css';
export const metadata:Metadata={icons:{icon:'/favicon.svg'},verification:{google:'Z6aFRrOr30rGHttHyoRxTAoD3UcldFcUo33PM9CedMI',other:{'naver-site-verification':'96383c6c12683dabe0c24a263699c65f4f73afcd'}}};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="ko"><body>{children}</body></html>}
