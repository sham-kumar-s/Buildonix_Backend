import { crudRouter } from "../../utils/crudFactory";
import { Blog } from "./blogs.model";
import { createBlogDto, updateBlogDto } from "./blogs.dto";

export const blogRoutes = crudRouter({
  model: Blog,
  createSchema: createBlogDto,
  updateSchema: updateBlogDto,
  searchFields: ["title", "excerpt", "tags", "category"],
});