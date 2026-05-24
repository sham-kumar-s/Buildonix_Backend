import { crudRouter } from "../../utils/crudFactory";
import { Service } from "./services.model";
import { createServiceDto, updateServiceDto } from "./services.dto";

export const serviceRoutes = crudRouter({
  model: Service,
  createSchema: createServiceDto,
  updateSchema: updateServiceDto,
  searchFields: ["title", "shortDescription", "industries"],
  populate: ["relatedServices"],
});