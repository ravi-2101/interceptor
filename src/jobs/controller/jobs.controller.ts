import { Controller, Get, Query, UseInterceptors } from "@nestjs/common";
import { JobsService } from "../services/jobs.service";
import { RecentSearchService } from "../services/recent-search.service";
import { RecentSearchInterceptors } from "../interceptors/recent-search.interceptors";

@Controller('jobs')
export class JobsController{
    constructor(
        private jobsService : JobsService,
        private recentSearchService : RecentSearchService
    ){}
    
    @Get('search')
    @UseInterceptors(RecentSearchInterceptors)
    search(@Query("query")  query : string){
        return this.jobsService.search(query || "")
    }



    @Get('recent-search')
    getRecentSearch(@Query("token")  token : string){
        return this.recentSearchService.find(token)
    }
}