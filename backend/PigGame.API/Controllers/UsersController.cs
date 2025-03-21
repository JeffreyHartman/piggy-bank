using Microsoft.AspNetCore.Mvc;
using PigGameLibrary.Models;

namespace PigGame.API.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class UsersController : ControllerBase
    {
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
