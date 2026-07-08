import express from 'express'
import prisma from "../lib/prisma.js";
import jwt from "jsonwebtoken";


const router = express.Router();

router.get("/:problemId",async(req,res)=>{
     try {
        console.log("hello");
        
        const token = req.headers.authorization?.split(" ")[1];
        if (!token) {
          return res.status(401).json({ error: "Unauthorized" });
        }
        const decoded = jwt.verify(token, "secretkey");
        const userId = decoded.userId;
        const problemId = req.params.problemId;
        console.log(userId,problemId);
        
        const submission  = await prisma.submission.findMany({
            where:{
                userId:userId,
                problemId:problemId
            }
        })
        console.log(submission);        
       res.status(200).json({ submission:submission});
     } catch (error) {
        res.status(400).json({erro:error});
     }
})

export default router;