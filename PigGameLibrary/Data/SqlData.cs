using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using PigGameLibrary.Databases;
using PigGameLibrary.Models;

namespace PigGameLibrary.Data
{
    public class SqlData : ISqlData
    {
        private readonly ISqlDataAccess _db;
        private const string connectionStringName = "SqlDb";
        public SqlData(ISqlDataAccess db)
        {
            _db = db;
        }
        public List<PigModel> GetPigsByUderId(int userId)
        {
            return _db.LoadData<PigModel, dynamic>("dbo.spPigByUserId",
                                                 new { userId },
                                                 connectionStringName,
                                                 true);
        }

        public List<UsersModel> GetUserById(int userId)
        {
            return _db.LoadData<UsersModel, dynamic>("dbo.spUserById",
                                                     new { userId },
                                                     connectionStringName,
                                                     true);
        }

    }
}
