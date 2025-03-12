CREATE TABLE [dbo].[UserTasks]
(
	[Id] INT NOT NULL PRIMARY KEY IDENTITY, 
    [TaskId] INT NOT NULL, 
    [UserId] INT NOT NULL, 
    [CoinReward] INT NOT NULL, 
    [CompletedDate] DATETIME2 NOT NULL, 
    CONSTRAINT [FK_UserTasks_Tasks] FOREIGN KEY (TaskId) REFERENCES Tasks(Id), 
    CONSTRAINT [FK_UserTasks_Users] FOREIGN KEY (UserId) REFERENCES Users(Id)
)
