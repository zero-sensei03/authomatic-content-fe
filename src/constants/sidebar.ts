import type { IconType } from "react-icons";
import { FaNewspaper } from "react-icons/fa6";
import { FaFilePdf } from "react-icons/fa";
import { GrDashboard } from "react-icons/gr";
import { SiContentstack } from "react-icons/si";

export interface menuType {
    icon: IconType;
    title: string;
    key: string;
    url?: string;
    children?: menuType[]
    isNew?: boolean;
}

export interface SidebarType {
    name: string;
    menu: menuType[]
}

export const sidebarMenu: SidebarType[] = [
    {
        name: "Dashboard",
        menu: [
            {
                icon: GrDashboard,
                title: "Dashboard",
                key: "dashboard",
                url: "/"
            }
        ],
    },
    {
        name: "Generators",
        menu: [
            {
                icon: FaFilePdf,
                title: "PDF Document",
                key: "pdf-document-generator",
                url: "/pdf-document-generator"
            },
            {
                icon: SiContentstack,
                title: "Content",
                key: "content-generator",
                url: "/content-generator"
            },
            {
                icon: FaNewspaper,
                title: "Article",
                key: "article-generator",
                url: "/article-generator"
            },
        ]
    }
]