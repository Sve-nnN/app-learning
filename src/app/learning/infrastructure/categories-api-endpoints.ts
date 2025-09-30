import { environment } from "../../../environments/environment";
import { CategoryAssembler } from "./categories-assember";
import { CategoriesResponse, CategoryResource } from "./categories-response";
import { Category } from "../domain/model/category.entity";
import { HttpClient } from "@angular/common/http";
import { BaseApiEndpoint } from "../../shared/infrastructure/base-api-endpoint";

export class CategoriesApiEndpoint extends BaseApiEndpoint<Category, CategoryResource, CategoriesResponse, CategoryAssembler>{
    constructor(http: HttpClient){
        super(http, `${environment.platformProviderApiBaseUrl}${environment.platformProviderCategoriesEndpointPath}`, new CategoryAssembler());
    }
}