using Microsoft.AspNetCore.Authentication;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using PigGameLibrary.Models;
using PigGame.API.Helpers;
using System.DirectoryServices.AccountManagement;
using System.Runtime.Versioning;

namespace PigGame.API.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class UsersController : ControllerBase
    {
        [HttpGet("info")]
        [Authorize]
        public IActionResult GetUserInfo()
        {
            if (!OperatingSystem.IsWindows())
            {
                return StatusCode(StatusCodes.Status501NotImplemented, "This endpoint is only supported on Windows platforms.");
            }

            var user = HttpContext.User;

            var username = user.Identity?.Name; // e.g., "ECU\username"
            if (string.IsNullOrEmpty(username))
            {
                return Unauthorized("User is not authorized.");
            }

            var isAuthenticated = user.Identity?.IsAuthenticated;
            UserDetails userDetails = ActiveDirectoryHelper.GetUserDetailsFromAD(username);

            // TODO: We should query our db and determine if the user is in our system already
            //   if so, we should get any other relevant user information to add to the response (coins)
            //   if not, we should add the user to our system
            return Ok(new
            {
                Username = username,
                IsAuthenticated = isAuthenticated,
                FullName = userDetails.FullName,
                Email = userDetails.Email,
            });
        }

        // GET: api/<UsersController>
        [HttpGet]
        public IEnumerable<UsersModel> Get()
        {
            throw new NotImplementedException();
        }

        // GET api/<UsersController>/5
        [HttpGet("{id}")]
        public UsersModel Get(int id)
        {
            throw new NotFiniteNumberException();
        }

        //// POST api/<UsersController>
        //[HttpPost]
        //public void Post([FromBody]string value)
        //{
        //}

        //// PUT api/<UsersController>/5
        //[HttpPut("{id}")]
        //public void Put(int id, [FromBody]string value)
        //{
        //}

        //// DELETE api/<UsersController>/5
        //[HttpDelete("{id}")]
        //public void Delete(int id)
        //{
        //}
    }
}
