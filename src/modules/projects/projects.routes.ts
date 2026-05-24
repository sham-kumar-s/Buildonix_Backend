import { crudRouter } from "../../utils/crudFactory";
import { Project } from "./projects.model";
import { createProjectDto, updateProjectDto } from "./projects.dto";

export const projectRoutes = crudRouter({
  model: Project,
  createSchema: createProjectDto,
  updateSchema: updateProjectDto,
  searchFields: ["title", "category", "client", "location"],
});