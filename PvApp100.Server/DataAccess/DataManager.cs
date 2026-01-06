using Microsoft.Data.SqlClient;
using System.Collections.Generic;

namespace PvApp100.Server.DataAccess
{
    public class DataManager
    {
        private readonly DbGateway dbGateway = new DbGateway();

        public List<Falcon> GetFalcons()
        {
            var sqlCmd = "select * from dbo.[User]";
            return this.dbGateway.GetFromDatabase<Falcon>(sqlCmd, DbGateway.ReadFalcon);
        }

        public List<Class> GetClasses()
        {
            var sqlCmd = "select * from dbo.[Class]";
            return this.dbGateway.GetFromDatabase<Class>(sqlCmd, DbGateway.ReadClass);
        }


        public List<Assignment> GetAssignments()
        {
            var sqlCmd = "select a.Id, a.Name, c.Name, a.DueDate from dbo.Assignment a  inner join dbo.Class c  on a.ClassId = c.Id";
            return this.dbGateway.GetFromDatabase<Assignment>(sqlCmd, DbGateway.ReadAssignment);
        }
        public List<Assignment> GetTeacherAssignments(int teacherId)
        {
            var sqlCmd = """
                SELECT a.Id, a.Name, c.Name, a.DueDate
                FROM [dbo].[Assignment] a with (nolock)
                inner join [dbo].[Class] c with (nolock)
                on a.ClassId = c.Id
                inner join [dbo].[User] u with (nolock)
                on c.Teacher = u.UserID
                where u.UserID = 
                """;
            return this.dbGateway.GetFromDatabase<Assignment>(sqlCmd + teacherId.ToString(), DbGateway.ReadAssignment);
        }

        public List<Submission> GetSubmissions(string whereClause)
        {
            var sqlCmd = """
                                      SELECT s.[Id]
                                      ,[AssignmentId]
                                	  ,a.Name AssignmentName
                                      ,s.[UserId]
                					  ,u.Name
                                      ,[SubFileName]
                                      ,[SubFileContent]
                                      ,[ImageName]
                                      ,[ImageContent]
                                      ,[SubStatus]
                                      ,[Grade]
                                  FROM [PvClass].[dbo].[Submission] s with (nolock)
                                  inner join Assignment a with (nolock)
                                  on s.AssignmentId = a.Id
                				  inner join [dbo].[User] u with (nolock)
                				  on s.UserId = u.UserID
                                  where 
                """;

            return this.dbGateway.GetFromDatabase<Submission>(sqlCmd + whereClause, DbGateway.ReadSubmission);
        }

        public int AddSubmission(Submission submission)
        {
            string sqlCmd = """
                         INSERT INTO [dbo].[Submission]
                         ([AssignmentId]
                               , [UserId]
                               , [SubFileName]
                               , [SubFileContent]
                               , [ImageName]
                               , [ImageContent])
                         VALUES
                               (@AssignmentId
                               , @UserId
                               , @SubFileName
                               , @SubFileContent
                               , @ImageName
                               , @ImageContent);
                        SELECT @@IDENTITY AS 'subId'; 
                        """;

            return this.dbGateway.AddSubmission(sqlCmd, submission);
        }
        public void UpdateSubmission(Submission sub)
        {
            string sqlCmd = """
                         UPDATE [dbo].[Submission] set subStatus = '@status', grade = @grade
                         where id = @subId;
                        """;

            sqlCmd = sqlCmd.Replace("@status", sub.Status.ToString());
            sqlCmd = sqlCmd.Replace("@grade", sub.Grade.ToString());
            sqlCmd = sqlCmd.Replace("@subId", sub.Id.ToString());

            this.dbGateway.UpdateSubmission(sqlCmd);
        }
        public int AddFalcon(Falcon falcon)
        {
            string sqlCmd = """
                         INSERT INTO [dbo].[User]
                         ([Name]
                               , [Role]
                               , [StudentID]
                               , [Email]
                               , [UserPw])
                         VALUES
                               (@Name
                               , @Role
                               , @StudentID
                               , @Email
                               , @UserPw);
                        SELECT @@IDENTITY AS 'subId'; 
                        """;

            return this.dbGateway.AddFalcon(sqlCmd, falcon);
        }

    }

}
