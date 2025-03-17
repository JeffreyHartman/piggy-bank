using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace PigGameLibrary.Models
{
    public class UsersModel
    {
        public int Id { get; set; }
        public string UserName { get; set; }
        public string DisplayName { get; set; }
        public DateOnly CreatedDate { get; set; }
        public int Coins { get; set; }
    }
}
