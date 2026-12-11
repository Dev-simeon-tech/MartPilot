import app from "@/app";
import { envConfig } from "./config/environment.config";

const PORT = envConfig.app.port;

app.listen(PORT, () => {
  console.log(`MartPilot server running at: http://localhost:${PORT}`);
});
