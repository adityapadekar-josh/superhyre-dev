import { Router } from "express";
import { authRouter } from "./routes/auth.routes";
import { jobRouter } from "./routes/job.routes";
import { interviewRouter } from "./routes/interview.routes";
import { reportRouter } from "./routes/report.routes";
import { mediaRouter } from "./routes/media.routes";
import { simulationRouter } from "./routes/simulation.routes";
import { organizationRouter } from "./routes/organization.routes";
import { adminRouter } from "./routes/admin.routes";
import { dashboardRouter } from "./routes/dashboard.routes";

const router = Router();

router.use("/auth", authRouter);
router.use("/dashboard", dashboardRouter);
router.use("/job", jobRouter);
router.use("/interview", interviewRouter);
router.use("/report", reportRouter);
router.use("/media", mediaRouter);
router.use("/simulation", simulationRouter);
router.use("/organization", organizationRouter);
router.use("/admin", adminRouter);

export default router;
