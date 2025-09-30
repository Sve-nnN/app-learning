import { Injectable } from "@angular/core";
import { CategoriesApiEndpoint } from "./categories-api-endpoints";
import { Category } from "../domain/model/category.entity";
import { Observable } from "rxjs/internal/Observable";
import { BaseApi } from "../../shared/infrastructure/base-api";
import { HttpClient } from "@angular/common/http";

@Injectable({ providedIn: 'root' })

export class LearningApi extends BaseApi{
    private readonly categoriesEndpoint: CategoriesApiEndpoint;
    constructor(http: HttpClient){
        super();
        this.categoriesEndpoint=new CategoriesApiEndpoint(http);
    }
    getCategory(id:number):Observable<Category>{
        return this.categoriesEndpoint.getById(id);
    }
    getCategories():Observable<Category[]>{
        return this.categoriesEndpoint.getAll();
    }
    createCategory(category:Category):Observable<Category>{
        return this.categoriesEndpoint.create(category);
    }
    updateCategory(category:Category):Observable<Category>{
        return this.categoriesEndpoint.update(category, category.id);
    }
    deleteCategory(id:number):Observable<void>{
        return this.categoriesEndpoint.delete(id);
    }
}