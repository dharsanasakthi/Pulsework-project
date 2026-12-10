import express from "express";
import cors from "cors";
import mongoose from "mongoose";
import taskrouter from "../routes/tasks.js";
import requireAuth from "./middlewares/auth.js";
import {describe} from '@jest/globals'

const app=new express();
app.use(express.json());
app.use("/api/tasks",requireAuth,taskrouter);

describe("Test task based API calls/paths",()=>{
    test("Need to create a new task without error",async()=>{
        const response = await request(app).
        post("/api/tasks/").
        set({"Authorization" : `Bearer ${token}`}).
        send(
            {
                "title":"Task 1 from the test API",
                "owner" :owner
            }
        );
    expecct(response.body.title).toBe("Task 1 from the test API");
    expect(response.body.user)
    })


})