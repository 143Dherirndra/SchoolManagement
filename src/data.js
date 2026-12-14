
import { FaBook, FaRegBell } from "react-icons/fa";
import { GiTeacher } from "react-icons/gi";
import { IoIosSettings } from "react-icons/io";
import {
  PiStudentBold,
  PiHouseBold, 
} from "react-icons/pi";
export const AdminSideData= [
    {
        "name":"Dashbboard",
        "route":"dashboard",
         icon:PiHouseBold
    }
    ,
    
     {
        "name":"Student",
        "route":"studashboard",
        icon:PiStudentBold
    },
     {
        "name":"Teacher",
        "route":"teacherDetail",
        icon:GiTeacher
    },
     {
        "name":"Attendce",
        "route":"Attendece",
         icon:FaBook
    },
     {
        "name":"Notice",
        "route":"Notice",
         icon:FaRegBell
    },
     {
        "name":"Settings",
        "route":"settings",
       icon:IoIosSettings
    }
]

export const TeacherSide= [
    {
        "name":"Dashbboard",
        "route":"teacherdashboard",
         icon:PiHouseBold
    }
    ,
    
     {
        "name":"MyStudent",
        "route":"studashboard",
        icon:PiStudentBold
    },
     {
        "name":"Home Work",
        "route":"/teacherlayout/attendece",
        icon:GiTeacher
    },
     {
        "name":"Attendce",
        "route":"attendece",
         icon:FaBook
    },
     {
        "name":"Assignment",
        "route":"Notice",
         icon:FaRegBell
    },
     {
        "name":"Mark & result",
        "route":"settings",
       icon:IoIosSettings
    }
]


export const StudentSide= [
    {
        "name":"Student",
        "route":"teacherdashboard",
         icon:PiHouseBold
    }
    
]


export const  Atten=[];
