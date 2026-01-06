using Microsoft.AspNetCore.Mvc;
using PvApp100.Server.DataAccess;

namespace PvApp100.Server.Controllers
{
    [ApiController]
    [Route("Falcons")]
    public class FalconsController : ControllerBase
    {
        private readonly ILogger<FalconsController> _logger;

        [HttpGet]
        public List<Falcon> Get()
        {
            return new DataManager().GetFalcons();
        }

        [HttpGet("Assignments")]
        public List<Assignment> GetAssignments()
        {
            return new DataManager().GetAssignments();
        }

        [HttpGet("teacherAssignments/{teacherId?}")]
        public List<Assignment> GetTeacherAssignments(int teacherId)
        {
            return new DataManager().GetTeacherAssignments(teacherId);
        }

        [HttpGet("SubmissionsByU/{userId?}")]
        public List<Submission> GetSubmissionsByU(int userId)
        {
            return new DataManager().GetSubmissions("u.UserId = " + userId.ToString());
        }

        [HttpGet("SubmissionsByA/{assignmentId?}")]
        public List<Submission> GetSubmissionsByA(int assignmentId)
        {
            return new DataManager().GetSubmissions("a.id = " + assignmentId.ToString());
        }

        [HttpGet("login/{email?}")]
        public Falcon Login(string email)
        {
            var falcons = new DataManager().GetFalcons();
            foreach (var f in falcons)
            {
                if (f.Email == email)
                {
                    return f;
                }
            }

            return new Falcon();
        }

        [HttpPost("Submission")]
        public int AddSubmission([FromForm] IFormCollection fc)
        {
            var submission = new Submission
            {
                AssignmentId = Convert.ToInt16(fc["AssignmentId"]),
                UserId = Convert.ToInt32(fc["UserId"]),
                FileName = fc["FileName"],
                ImageName = fc["ImageName"]
            };

            if (fc.Files.Count > 0)
            {
                submission.FileContent = FormFileToBytes(fc.Files[0]);
            }

            if (fc.Files.Count > 1)
            {
                submission.ImageContent = FormFileToBytes(fc.Files[1]);
            }
            
            return new DataManager().AddSubmission(submission);
        }

        [HttpPost("submissions")]
        public void UpdateSubmission(Submission sub)
        {
            new DataManager().UpdateSubmission(sub);
        }
        [HttpPost("Register")]
        public int AddFalcon(Falcon falcon)
        {
            return new DataManager().AddFalcon(falcon);
        }

        [HttpGet("Classes")]
        public List<Class> GetClasses()
        {
            return new DataManager().GetClasses();
        }

        private static byte[] FormFileToBytes(IFormFile ff)
        {
            using var ms = new MemoryStream();
            ff.CopyTo(ms);
            return ms.ToArray();
        }
    }
}
