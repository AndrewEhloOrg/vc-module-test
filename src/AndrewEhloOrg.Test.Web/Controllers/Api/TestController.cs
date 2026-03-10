using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Permissions = AndrewEhloOrg.Test.Core.ModuleConstants.Security.Permissions;

namespace AndrewEhloOrg.Test.Web.Controllers.Api;

[Authorize]
[Route("api/test")]
public class TestController : Controller
{
    // GET: api/test
    /// <summary>
    /// Get message
    /// </summary>
    /// <remarks>Return "Hello world!" message</remarks>
    [HttpGet]
    [Route("")]
    [Authorize(Permissions.Read)]
    public ActionResult<string> Get()
    {
        return Ok(new { result = "Hello world!" });
    }
}
