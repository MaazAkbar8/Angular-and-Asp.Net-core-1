using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using todoApp.Server.Models;

namespace todoApp.Server.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class TodosController : ControllerBase
    {

        // Simple in-memory store
        private static readonly List<TodoItem> _todos = new List<TodoItem>();
        private static int _nextId = 1;


        [HttpGet]
        public ActionResult<IEnumerable<TodoItem>> GetAll()
        {
            return Ok(_todos);
        }


        [HttpGet("{id}")]
        public ActionResult<TodoItem> Get(int id)
        {
            var item = _todos.FirstOrDefault(t => t.Id == id);
            if (item == null) return NotFound();
            return Ok(item);
        }


        [HttpPost]
        public ActionResult<TodoItem> Create(TodoItem model)
        {
            model.Id = _nextId++;
            _todos.Add(model);
            return CreatedAtAction(nameof(Get), new { id = model.Id }, model);
        }


        [HttpPut("{id}")]
        public ActionResult Update(int id, TodoItem model)
        {
            var existing = _todos.FirstOrDefault(t => t.Id == id);
            if (existing == null) return NotFound();
            existing.Title = model.Title;
            existing.IsDone = model.IsDone;
            return NoContent();
        }


        [HttpDelete("{id}")]
        public ActionResult Delete(int id)
        {
            var existing = _todos.FirstOrDefault(t => t.Id == id);
            if (existing == null) return NotFound();
            _todos.Remove(existing);
            return NoContent();
        }
    }
}
