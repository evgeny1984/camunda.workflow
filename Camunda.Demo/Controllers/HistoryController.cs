using Camunda.Api.Client;
using Camunda.Api.Client.Deployment;
using Camunda.Api.Client.History;
using Camunda.Api.Client.Message;
using Camunda.Api.Client.ProcessDefinition;
using Camunda.Api.Client.Signal;
using Camunda.Demo.Dto;
using Camunda.Demo.Helpers;
using Microsoft.AspNetCore.Mvc;
using Microsoft.Extensions.Logging;
using Microsoft.Extensions.Options;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;

namespace Camunda.Demo.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class HistoryController : Controller
    {
        private readonly ILogger _logger;
        private readonly string _StandardURLParameters = "";
        private IHttpClientService _baseHttpClient;
        private readonly CamundaClient _CamundaClient;

        public HistoryController(IHttpClientService baseHttpClient, IOptionsSnapshot<AppSettings> appSettings, ILogger<ProcessDefinitionController> logger)
        {
            _baseHttpClient = baseHttpClient;
            _logger = logger;
            _StandardURLParameters = appSettings.Value.CamundaEngineUrl;
            _CamundaClient = CamundaClient.Create(_StandardURLParameters);
        }

        [HttpGet]
        public async Task<IEnumerable<HistoricProcessInstance>> GetProcessDefinitions()
        {
            var result = await _CamundaClient.History.ProcessInstances.Query().List();

            return result;
        }

    }
}
