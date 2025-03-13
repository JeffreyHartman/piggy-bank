/*
Post-Deployment Script Template							
--------------------------------------------------------------------------------------
 This file contains SQL statements that will be appended to the build script.		
 Use SQLCMD syntax to include a file in the post-deployment script.			
 Example:      :r .\myfile.sql								
 Use SQLCMD syntax to reference a variable in the post-deployment script.		
 Example:      :setvar TableName MyTable							
               SELECT * FROM [$(TableName)]					
--------------------------------------------------------------------------------------
*/
if not exists (select 1 from dbo.Tasks)
begin
    insert into dbo.Tasks(Name,Description,CoinReward)
    values('overDraft','Sign up a memeber for overdraft protection',100),
    ('gap','Sign up a member for gap insurace', 75),
    ('thing','Sign up memeber for that one thing',150)
end

if not exists (select 1 from dbo.Users)
begin
    insert into dbo.Users(UserName,DisplayName,Coins,CreatedDate)
    values('JAnderson','Jordan',5000,'2025-03-01'),
    ('JHartman', 'Jeff',500, '2025-03-01')
end

if not exists (select 1 from dbo.UserTasks)
begin
    declare @taskID1 int;
    declare @taskID2 int;
    declare @taskID3 int;
    declare @userID1 int;
    declare @userID2 int;
    declare @taskPoints1 int;
    declare @taskPoints2 int;
    declare @taskPoints3 int;

    select @taskID1 = Id from dbo.Tasks where Name = 'overDraft';
    select @taskID2 = Id from dbo.Tasks where Name = 'gap';
    select @taskID3 = Id from dbo.Tasks where Name = 'thing';
    select @taskPoints1 = CoinReward from dbo.Tasks where Name = 'overDraft';
    select @taskPoints2 = CoinReward from dbo.Tasks where Name = 'gap';
    select @taskPoints3 = CoinReward from dbo.Tasks where Name = 'thing';
    select @userID1 = Id from dbo.Users where UserName = 'JAnderson';
    select @userID2 = Id from dbo.Users where UserName = 'JHartman';


    insert into dbo.UserTasks(TaskId,UserId,CoinReward,CompletedDate)
    values(@taskID1, @userID1, @taskPoints1,'2025-03-01'),
    (@taskID2, @userID2, @taskPoints2,'2025-02-01')
end

if not exists(select 1 from dbo.Pig)
begin

    select @userID1 = Id from dbo.Users where UserName = 'JAnderson';
    select @userID2 = Id from dbo.Users where UserName = 'JHartman';

    insert into dbo.Pig(UserId, FirstName, LastName, Svg, Size)
    values(@userID1, 'Homer', 'Simpson', '<svg></svg>', 100),
    (@userID2, 'Spider', 'Pig', '<svg></svg>',110)
end