using Camunda.Demo.Dto;
using Camunda.Demo.Helpers;
using Microsoft.AspNetCore.Mvc;
using Microsoft.Extensions.Logging;
using System.Collections.Generic;
using System.Threading.Tasks;

namespace Camunda.Demo.Controllers
{
    [Produces("application/json")]
    [Route("api/[controller]")]
    [ApiController]
    public class CamundaEngineController : Controller
    {
        private readonly ILogger _logger;
        private readonly string _StandardURLParameters = "";
        private IHttpClientService _baseHttpClient;

        public CamundaEngineController(IHttpClientService baseHttpClient, ILogger<CamundaEngineController> logger)
        {
            _baseHttpClient = baseHttpClient;
            _logger = logger;
        }

        [HttpGet]
        public async Task<IEnumerable<ProcessDefinition>> GetProcessDefinitions()
        {
            // Build url
            string queryString = $"{_StandardURLParameters}/orders/companies";
            var result = await _baseHttpClient.Get<List<ProcessDefinition>>(queryString);

            return result;
        }

        // GET api/<CamundaEngineController>/5
        [HttpGet("{id}")]
        public async Task<IActionResult> GetProcessDefinition([FromRoute] string id)
        {
            if (!ModelState.IsValid)
            {
                return BadRequest(ModelState);
            }

            // Build url
            string queryString = $"{_StandardURLParameters}/orders/companies/{id}";
            var processDefinition = await _baseHttpClient.Get<ProcessDefinition>(queryString);

            return Ok(processDefinition);
        }

        // TODO POST api/<CamundaEngineController>
        [HttpPost]
        public void PostProcessDefinition([FromBody] string value)
        {
        }

        // PUT api/<CamundaEngineController>/5
        [HttpPut("{id}")]
        public async Task<IActionResult> Put([FromRoute] string id, [FromBody] ProcessDefinition processDefinition)
        {
            if (!ModelState.IsValid)
            {
                return BadRequest(ModelState);
            }

            if (id != processDefinition.Id)
            {
                return BadRequest();
            }

            string queryString = $"{_StandardURLParameters}/orders/companies/{id}";
            await _baseHttpClient.Put<ProcessDefinition>(queryString, processDefinition);

            return NoContent();
        }

        // DELETE api/<CamundaEngineController>/5
        [HttpDelete("{id}")]
        public async Task<IActionResult> Delete([FromRoute] string id)
        {
            if (!ModelState.IsValid)
            {
                return BadRequest(ModelState);
            }
            // Build url
            string queryString = $"{_StandardURLParameters}/orders/companies/{id}";
            await _baseHttpClient.Delete(queryString);

            return Ok($"Process definition with ID: {id} was deleted successfuly.");
        }
    }
}
