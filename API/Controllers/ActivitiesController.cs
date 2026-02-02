using System;
using Application.Activities.Commands;
using Application.Activities.Queries;
using Domain;
using MediatR;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using Persistence;

namespace API.Controllers;

public class ActivitiesController: BaseApiController
{
    [HttpGet]
    public async Task<ActionResult<List<Activity>>> GetActivities()
    {
        Console.WriteLine("GetActivities API HIT");
        return await Mediator.Send(new GetActivityList.Query());
    }
    [HttpGet("{id}")]
    public async Task<ActionResult<Activity>>GetActivityDetail(string id)
    {
        return await Mediator.Send(new GetActivityDetails.Query{Id=id});
    }

    [HttpPost]
    public async Task<ActionResult<string>> CreateActivity(Activity activity)
    {
        return await Mediator.Send(new CreateActivity.Command{Activity=activity});
    }
    [HttpPut("{id}")]
    public async Task<ActionResult> EditActivity(string id, Activity activity)
    {
        if (id != activity.Id) return BadRequest();
        await Mediator.Send(new EditActivity.Command { Activity = activity });
        return Ok(activity);
    }

    [HttpDelete("{id}")]
    public async Task<ActionResult> DeleteActivity(string id)
    {
        await Mediator.Send(new DeleteActivity.Command{Id=id});
        return Ok();
    }
}